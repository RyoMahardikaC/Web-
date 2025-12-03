<script setup lang="ts"> 
import RegisteredUserController from '@/actions/App/Http/Controllers/Auth/RegisteredUserController';
import InputError from '@/components/InputError.vue';
import TextLink from '@/components/TextLink.vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthBase from '@/layouts/auth/AuthSimpleLayout.vue';
import { login } from '@/routes';
import { Form, Head } from '@inertiajs/vue3';
import { LoaderCircle } from 'lucide-vue-next';
</script>

<template>
    <AuthBase class="bg-gray-50 min-h-screen flex items-center justify-center">
        <Head title="Register" />

        <div class="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
            <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Create an account</h2>
            <p class="text-center text-gray-600 mb-6">Enter your details below to create your account</p>

            <Form
                v-bind="RegisteredUserController.store.form()"
                :reset-on-success="['password', 'password_confirmation']"
                v-slot="{ errors, processing }"
                class="flex flex-col gap-6"
            >
                <div class="grid gap-6">
                    <div class="grid gap-2">
                        <Label for="name">Full Name</Label>
                        <Input
                            id="name"
                            type="text"
                            name="name"
                            required
                            autofocus
                            :tabindex="1"
                            autocomplete="name"
                            placeholder="Full name"
                            class="border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200"
                        />
                        <InputError :message="errors.name" />
                    </div>

                    <div class="grid gap-2">
                        <Label for="email">Email address</Label>
                        <Input
                            id="email"
                            type="email"
                            name="email"
                            required
                            :tabindex="2"
                            autocomplete="email"
                            placeholder="email@example.com"
                            class="border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200"
                        />
                        <InputError :message="errors.email" />
                    </div>

                    <div class="grid gap-2">
                        <Label for="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            name="password"
                            required
                            :tabindex="3"
                            autocomplete="new-password"
                            placeholder="Password"
                            class="border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200"
                        />
                        <InputError :message="errors.password" />
                    </div>

                    <div class="grid gap-2">
                        <Label for="password_confirmation">Confirm Password</Label>
                        <Input
                            id="password_confirmation"
                            type="password"
                            name="password_confirmation"
                            required
                            :tabindex="4"
                            autocomplete="new-password"
                            placeholder="Confirm password"
                            class="border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200"
                        />
                        <InputError :message="errors.password_confirmation" />
                    </div>

                    <Button
                        type="submit"
                        class="mt-4 w-full bg-green-500 hover:bg-green-600 text-white"
                        :tabindex="5"
                        :disabled="processing"
                    >
                        <LoaderCircle v-if="processing" class="h-4 w-4 animate-spin" />
                        Create account
                    </Button>
                </div>

                <div class="text-center text-sm text-gray-600 mt-4">
                    Already have an account?
                    <TextLink :href="login()" class="text-green-500 hover:underline" :tabindex="6">
                        Log in
                    </TextLink>
                </div>
            </Form>
        </div>
    </AuthBase>
</template>
